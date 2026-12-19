from django.db import migrations
from django.db.models import Q


# Active microsites whose brochure slug is missing from the catalog.
# slug must stay in sync with BROCHURE_SLUG in that site's DownloadBrochureModal.jsx.
ADDED_BROCHURES = [
    (3, 'aditya-birla-him', 'Aditya Birla — Health Insurance Manager', 'ABC Finishing School Program.pdf'),
    (4, 'freecharge-gold-re', 'Freecharge — Gold Loan Relationship Executive', 'GoldPro Career Program.pdf'),
    (5, 'freecharge-gold-sm', 'Freecharge — Gold Loan Sales Manager', 'GoldPro Career Program.pdf'),
    (6, 'hero-ccm', 'Hero Housing — Central Credit Manager', 'Housing Finance Pragati Program.pdf'),
    (7, 'axis-virtual-relationship-manager', 'Axis Bank — Virtual Relationship Manager', 'Virtual Relationship Manager Program.pdf'),
    (150, 'hero-collection-officer', 'Hero Housing — Collection Officer', 'Housing Finance Pragati Program.pdf'),
]


def add_brochures(apps, schema_editor):
    MicrositeBrochure = apps.get_model('api', 'MicrositeBrochure')
    for sort_order, slug, name, download_name in ADDED_BROCHURES:
        MicrositeBrochure.objects.get_or_create(
            slug=slug,
            defaults={
                'name': name,
                'download_name': download_name,
                'sort_order': sort_order,
            },
        )


def remove_brochures(apps, schema_editor):
    MicrositeBrochure = apps.get_model('api', 'MicrositeBrochure')
    MicrositeBrochure.objects.filter(
        slug__in=[row[1] for row in ADDED_BROCHURES],
    ).filter(Q(file='') | Q(file__isnull=True)).delete()


class Migration(migrations.Migration):

    dependencies = [
        ('api', '0036_rename_elevate_vrm_quiz_program'),
    ]

    operations = [
        migrations.RunPython(add_brochures, remove_brochures),
    ]
