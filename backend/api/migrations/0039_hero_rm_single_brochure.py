from django.db import migrations


OLD_SLUGS = ('hero-rm-online', 'hero-rm-offline')
NEW_SLUG = 'hero-rm'
NEW_NAME = 'Hero Housing — RM'
NEW_DOWNLOAD_NAME = 'HHFPP (RM) online.pdf'


def use_one_hero_rm_brochure(apps, schema_editor):
    MicrositeBrochure = apps.get_model('api', 'MicrositeBrochure')
    brochure, _created = MicrositeBrochure.objects.get_or_create(
        slug=NEW_SLUG,
        defaults={
            'name': NEW_NAME,
            'download_name': NEW_DOWNLOAD_NAME,
            'sort_order': 160,
        },
    )
    brochure.name = NEW_NAME
    brochure.sort_order = 160
    if not brochure.download_name:
        brochure.download_name = NEW_DOWNLOAD_NAME

    # Keep a PDF already uploaded on the old online row, if the new row has none.
    if not brochure.file:
        previous = MicrositeBrochure.objects.filter(slug='hero-rm-online').exclude(pk=brochure.pk).first()
        if previous and previous.file:
            brochure.file = previous.file
            if previous.download_name:
                brochure.download_name = previous.download_name
    brochure.save()

    for old in MicrositeBrochure.objects.filter(slug__in=OLD_SLUGS):
        if old.file and (not brochure.file or old.file.name != brochure.file.name):
            old.file.storage.delete(old.file.name)
        old.delete()


def restore_two_hero_rm_brochures(apps, schema_editor):
    MicrositeBrochure = apps.get_model('api', 'MicrositeBrochure')
    MicrositeBrochure.objects.get_or_create(
        slug='hero-rm-online',
        defaults={
            'name': 'Hero Housing — RM (online)',
            'download_name': 'HHFPP (RM) online.pdf',
            'sort_order': 160,
        },
    )
    MicrositeBrochure.objects.get_or_create(
        slug='hero-rm-offline',
        defaults={
            'name': 'Hero Housing — RM (offline)',
            'download_name': 'HHFPP (RM) offline.pdf',
            'sort_order': 170,
        },
    )
    MicrositeBrochure.objects.filter(slug=NEW_SLUG, file='').delete()
    MicrositeBrochure.objects.filter(slug=NEW_SLUG, file__isnull=True).delete()


class Migration(migrations.Migration):

    dependencies = [
        ('api', '0038_restore_active_microsite_brochures'),
    ]

    operations = [
        migrations.RunPython(use_one_hero_rm_brochure, restore_two_hero_rm_brochures),
    ]
