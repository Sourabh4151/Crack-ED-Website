from django.db import migrations

PROGRAM_NAME = 'Hero Housing Finance Pragati Program - Credit and Operations Manager'
NEW_DETAILS = 'CTC of Rs 4 LPA'
OLD_DETAILS = 'CTC of Rs 4 LPA + incentives'


def forwards(apps, schema_editor):
    QuizProgram = apps.get_model('api', 'QuizProgram')
    QuizProgram.objects.filter(name=PROGRAM_NAME).update(details=NEW_DETAILS)


def backwards(apps, schema_editor):
    QuizProgram = apps.get_model('api', 'QuizProgram')
    QuizProgram.objects.filter(name=PROGRAM_NAME).update(details=OLD_DETAILS)


class Migration(migrations.Migration):

    dependencies = [
        ('api', '0033_remove_hero_rm_up_to'),
    ]

    operations = [
        migrations.RunPython(forwards, backwards),
    ]
