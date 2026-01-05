import { useTranslation } from 'react-i18next';
import * as yup from 'yup';

import { ACCEPTED_IMAGE_TYPES, NO_SPACE_START_END, NO_TWO_SPACE } from '@app/core/constants';

export const useCourseSchema = () => {
  const { t } = useTranslation();

  return yup.object().shape({
    file: yup
      .array()
      .length(1, t('VALIDATE.REQUIRED', { field: t('COURSE.FORM.IMAGE_LABEL') }) as string)
      .required(t('VALIDATE.REQUIRED', { field: t('COURSE.FORM.IMAGE_LABEL') }) as string)
      .test(
        'file-type',
        t('VALIDATE.FILE_TYPE', {
          field: t('COURSE.FORM.IMAGE_LABEL'),
          types: ACCEPTED_IMAGE_TYPES.join(', '),
        }) as string,
        (files) => {
          if (!files || files.length === 0) return false;
          return files.every((file: File) => ACCEPTED_IMAGE_TYPES.includes(file.type));
        },
      ),

    title: yup
      .string()
      .required(t('VALIDATE.REQUIRED', { field: t('COURSE.FORM.TITLE_LABEL') }) as string)
      .test(
        'no-space-start-end',
        t('VALIDATE.NO_SPACE_START_END', { field: t('COURSE.FORM.TITLE_LABEL') }) as string,
        (value) => {
          if (!value) return true;
          return NO_SPACE_START_END.test(value);
        },
      )
      .test(
        'no-two-space',
        t('VALIDATE.NO_TWO_SPACE', { field: t('COURSE.FORM.TITLE_LABEL') }) as string,
        (value) => {
          if (!value) return true;
          return NO_TWO_SPACE.test(value);
        },
      ),

    description: yup
      .string()
      .required(t('VALIDATE.REQUIRED', { field: t('COURSE.FORM.DESC_LABEL') }) as string)
      .test(
        'no-space-start-end',
        t('VALIDATE.NO_SPACE_START_END', { field: t('COURSE.FORM.DESC_LABEL') }) as string,
        (value) => {
          if (!value) return true;

          const lines = value.split('\n');
          return lines.every((line) => {
            if (!line) return true;
            return !line.startsWith(' ') && !line.endsWith(' ');
          });
        },
      )
      .test(
        'no-two-space',
        t('VALIDATE.NO_TWO_SPACE', { field: t('COURSE.FORM.DESC_LABEL') }) as string,
        (value) => {
          if (!value) return true;
          return !/ {2,}/.test(value);
        },
      ),

    courseType: yup
      .string()
      .required(t('VALIDATE.REQUIRED', { field: t('COURSE.FORM.TYPES_LABEL') }) as string),

    durationHours: yup
      .string()
      .nullable()
      .required(t('VALIDATE.REQUIRED', { field: t('COURSE.FORM.DURATIONS_LABEL') }) as string),

    domain: yup
      .string()
      .required(t('VALIDATE.REQUIRED', { field: t('COURSE.FORM.DOMAINS_LABEL') }) as string),

    applicableObjects: yup
      .string()
      .required(t('VALIDATE.REQUIRED', { field: t('COURSE.FORM.OBJECTS_LABEL') }) as string)
      .matches(
        NO_SPACE_START_END,
        t('VALIDATE.NO_SPACE_START_END', { field: t('COURSE.FORM.OBJECTS_LABEL') }) as string,
      )
      .matches(
        NO_TWO_SPACE,
        t('VALIDATE.NO_TWO_SPACE', { field: t('COURSE.FORM.OBJECTS_LABEL') }) as string,
      ),

    sfiaLevels: yup
      .array()
      .required(t('VALIDATE.REQUIRED', { field: t('COURSE.FORM.LEVELS_LABEL') }) as string),

    competencyAspects: yup
      .array()
      .required(t('VALIDATE.REQUIRED', { field: t('COURSE.FORM.ASPECTS_LABEL') }) as string),

    overview: yup
      .string()
      .notRequired()
      .test(
        'no-space-start-end',
        t('VALIDATE.NO_SPACE_START_END', { field: t('COURSE.FORM.OVERALL_LABEL') }) as string,
        (value) => {
          if (!value) return true;

          const lines = value.split('\n');
          return lines.every((line) => {
            if (!line) return true;
            return !line.startsWith(' ') && !line.endsWith(' ');
          });
        },
      )
      .test(
        'no-two-space',
        t('VALIDATE.NO_TWO_SPACE', { field: t('COURSE.FORM.OVERALL_LABEL') }) as string,
        (value) => {
          if (!value) return true;
          return !/ {2,}/.test(value);
        },
      ),

    courseInformation: yup
      .string()
      .notRequired()
      .test(
        'no-space-start-end',
        t('VALIDATE.NO_SPACE_START_END', {
          field: t('COURSE.FORM.COURSE_CONTENT_LABEL'),
        }) as string,
        (value) => {
          if (!value) return true;

          const lines = value.split('\n');
          return lines.every((line) => {
            if (!line) return true;
            return !line.startsWith(' ') && !line.endsWith(' ');
          });
        },
      )
      .test(
        'no-two-space',
        t('VALIDATE.NO_TWO_SPACE', { field: t('COURSE.FORM.COURSE_CONTENT_LABEL') }) as string,
        (value) => {
          if (!value) return true;
          return !/ {2,}/.test(value);
        },
      ),
  });
};
