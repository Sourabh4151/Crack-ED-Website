from django.db import migrations

PROGRAM_NAME = 'Piramal ProEdge Program - Relationship Manager'
NEW_DURATION = '5-week program'
OLD_DURATION = '3.5-month program'


def forwards(apps, schema_editor):
    QuizProgram = apps.get_model('api', 'QuizProgram')
    QuizProgram.objects.filter(name=PROGRAM_NAME).update(duration=NEW_DURATION)


def backwards(apps, schema_editor):
    QuizProgram = apps.get_model('api', 'QuizProgram')
    QuizProgram.objects.filter(name=PROGRAM_NAME).update(duration=OLD_DURATION)


class Migration(migrations.Migration):

    dependencies = [
        ('api', '0034_remove_hero_com_incentives'),
    ]

    operations = [
        migrations.RunPython(forwards, backwards),
    ]
