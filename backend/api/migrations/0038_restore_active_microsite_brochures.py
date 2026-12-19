from django.db import migrations


# Full brochure catalog for microsites in "Active Microsites".
# slug must stay in sync with BROCHURE_SLUG in that site's DownloadBrochureModal.jsx.
ACTIVE_BROCHURES = [
    (3, 'aditya-birla-him', 'Aditya Birla — Health Insurance Manager', 'ABC Finishing School Program.pdf'),
    (4, 'freecharge-gold-re', 'Freecharge — Gold Loan Relationship Executive', 'GoldPro Career Program.pdf'),
    (5, 'freecharge-gold-sm', 'Freecharge — Gold Loan Sales Manager', 'GoldPro Career Program.pdf'),
    (6, 'hero-ccm', 'Hero Housing — Central Credit Manager', 'Housing Finance Pragati Program.pdf'),
    (7, 'axis-virtual-relationship-manager', 'Axis Bank — Virtual Relationship Manager', 'Virtual Relationship Manager Program.pdf'),
    (8, 'yes-bank-rise', 'Yes Bank — Rise Program (SO)', 'Yes Bank Rise Program.pdf'),
    (10, 'kotak-ro-gold', 'Kotak Mahindra — RO (Gold)', 'Kotak Gold Excellence Program.pdf'),
    (20, 'kotak-so', 'Kotak Mahindra — SO', 'TALENT ACCELERATOR PROGRAM.pdf'),
    (30, 'axis-quess-fse', 'Axis Bank — Quess Field Sales Executive', 'Samriddhi Program.pdf'),
    (70, 'aviva-as', 'Aviva — Agency (AS)', 'FLS - Agency.pdf'),
    (80, 'aviva-ds', 'Aviva — Direct (DS)', 'FLS - Direct.pdf'),
    (100, 'bandhan-am', 'Bandhan Bank — Assistant Manager', 'PGP ASSISTANT MANAGER.pdf'),
    (120, 'banking-so', 'Banking — Sales Officer', 'Banking Sales Program.pdf'),
    (130, 'edtech-sales', 'Edtech Sales Executive', 'Edtech launchpad program.pdf'),
    (140, 'hero-credit-ops', 'Hero Housing — Credit & Operations Manager', 'Housing Finance Pragati Program.pdf'),
    (150, 'hero-collection-officer', 'Hero Housing — Collection Officer', 'Housing Finance Pragati Program.pdf'),
    (160, 'hero-rm-online', 'Hero Housing — RM (online)', 'HHFPP (RM) online.pdf'),
    (170, 'hero-rm-offline', 'Hero Housing — RM (offline)', 'HHFPP (RM) offline.pdf'),
    (190, 'mahindra', 'Mahindra Finance', 'Mahindra Finance Prarambh Program.pdf'),
    (200, 'piramal', 'Piramal', 'Piramal ProEdge Program.pdf'),
]


def restore_active_brochures(apps, schema_editor):
    MicrositeBrochure = apps.get_model('api', 'MicrositeBrochure')
    active_slugs = {row[1] for row in ACTIVE_BROCHURES}
    for sort_order, slug, name, download_name in ACTIVE_BROCHURES:
        brochure, created = MicrositeBrochure.objects.get_or_create(
            slug=slug,
            defaults={
                'name': name,
                'download_name': download_name,
                'sort_order': sort_order,
            },
        )
        if not created:
            brochure.name = name
            brochure.sort_order = sort_order
            if not brochure.download_name:
                brochure.download_name = download_name
            brochure.save(update_fields=['name', 'sort_order', 'download_name', 'updated_at'])

    for brochure in MicrositeBrochure.objects.exclude(slug__in=active_slugs):
        if brochure.file:
            continue
        brochure.delete()


def noop(apps, schema_editor):
    pass


class Migration(migrations.Migration):

    dependencies = [
        ('api', '0037_add_active_microsite_brochures'),
    ]

    operations = [
        migrations.RunPython(restore_active_brochures, noop),
    ]
