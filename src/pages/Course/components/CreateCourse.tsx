import { DeleteOutlined, FileImageFilled } from '@ant-design/icons';
import { Button, Form, Input, InputNumber, Typography, Upload, Image } from 'antd';
import { Rule } from 'antd/es/form';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { useCourseSchema } from '../schema/courseSchema';
import {
  AspectsCheckbox,
  CourseTypeSelect,
  DomainSelect,
  LevelSelect,
} from '@app/core/components/molecules';
import { NAVIGATE_URL } from '@app/core/constants';
import { yupSync } from '@app/core/helpers';
import { useCreateCourse } from '@app/core/hooks';
import type { CreateCourse } from '@app/core/interface';

const { Title } = Typography;
const { Dragger } = Upload;

const draggerProps = {
  name: 'file',
  multiple: false,
  beforeUpload: () => false,
};

const CreateCourse = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [form] = Form.useForm<CreateCourse>();
  const validator = [yupSync(useCourseSchema())] as unknown as Rule[];
  const { mutate: createCourse, isLoading } = useCreateCourse();
  const [fileList, setFileList] = useState<any[]>([]);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const handleChange = (info: any) => {
    const newFileList = info.fileList.slice(-1);
    setFileList(newFileList);
    form.setFieldsValue({ thumbnailImage: newFileList });

    if (newFileList.length > 0) {
      const file = newFileList[0].originFileObj;
      const reader = new FileReader();
      reader.onload = (e) => setPreviewImage(e.target?.result as string);
      reader.readAsDataURL(file);
    } else {
      setPreviewImage(null);
    }
  };

  useEffect(() => {
    const fileList = form.getFieldValue('thumbnailImage') as any[];
    if (fileList && fileList.length > 0) {
      const file = fileList[0].originFileObj;
      const reader = new FileReader();
      reader.onload = (e) => setPreviewImage(e.target?.result as string);
      reader.readAsDataURL(file);
    } else {
      setPreviewImage(null);
    }
  }, [form]);

  const onFinish = (values: CreateCourse & { file?: any }) => {
    const formData = new FormData();

    formData.append('title', values.title);
    formData.append('description', values.description);
    formData.append('courseType', values.courseType);
    formData.append('durationHours', values.durationHours.toString());
    formData.append('domain', values.domain);
    formData.append('applicableObjects', values.applicableObjects);
    formData.append('overview', values.overview || '');
    formData.append('courseInformation', values.courseInformation || '');
    formData.append('contactInformation', values.contactInformation || '');

    values.sfiaLevels?.forEach((level) => formData.append('sfiaLevels', level));
    values.competencyAspects?.forEach((aspect) => formData.append('competencyAspects', aspect));

    if (values.file?.length) {
      formData.append('thumbnailImage', values.file[0].originFileObj);
    }

    createCourse(formData, {
      onSuccess: () => {
        form.resetFields();
        navigate(NAVIGATE_URL.COURSE);
      },
    });
  };

  const handleCancel = () => {
    form.resetFields();
  };

  return (
    <div className='px-8 pb-4'>
      <Title level={3}>{t('COURSE.CREATE_TITLE')}</Title>

      <div className='p-8 w-full bg-white shadow-md rounded-[1.25rem]'>
        <Form form={form} layout='vertical' onFinish={onFinish}>
          <div className='flex flex-col mt-4'>
            <Form.Item
              label={t('COURSE.FORM.IMAGE_LABEL')}
              name='file'
              valuePropName='fileList'
              getValueFromEvent={(e) => e?.fileList?.slice(0, 1)}
              required
              rules={validator}
            >
              <Dragger
                {...draggerProps}
                fileList={fileList}
                onChange={handleChange}
                showUploadList={false}
                maxCount={1}
                className='border-[#FE7743]'
              >
                <p className='ant-upload-drag-icon'>
                  <FileImageFilled />
                </p>
                <p className='ant-upload-text font-light'>
                  {t('COURSE.FORM.IMAGE_PLACEHOLDER')} <br />
                </p>
                <Button className='text-[#FE7743]'>{t('BUTTON.UPLOAD')}</Button>
                <p className='ant-upload-hint mt-4'>{t('COURSE.FORM.THUMBNAIL_RULE')}</p>
              </Dragger>

              {previewImage && (
                <div className='mt-4 flex justify-center'>
                  <div className='relative inline-block'>
                    <Image
                      src={previewImage}
                      alt='Preview'
                      className='max-h-48 rounded-md border border-gray-300 object-contain'
                    />
                    <Button
                      onClick={() => {
                        setFileList([]);
                        setPreviewImage(null);
                        form.setFieldsValue({ file: [] } as any);
                      }}
                      className='absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600 p-0'
                    >
                      <DeleteOutlined />
                    </Button>
                  </div>
                </div>
              )}
            </Form.Item>
          </div>

          <div className='grid grid-cols-2 gap-4'>
            <Form.Item
              label={t('COURSE.FORM.TITLE_LABEL')}
              name='title'
              className='!mb-0'
              required
              rules={validator}
            >
              <Input placeholder={t<string>('COURSE.FORM.TITLE_PLACEHOLDER')} />
            </Form.Item>

            <Form.Item
              label={t('COURSE.FORM.TYPES_LABEL')}
              name='courseType'
              className='!mb-0'
              required
              rules={validator}
            >
              <CourseTypeSelect placeholder={t<string>('COURSE.FORM.TYPES_PLACEHOLDER')} />
            </Form.Item>

            <Form.Item
              label={t('COURSE.FORM.DURATIONS_LABEL')}
              className='!mb-0'
              name='durationHours'
              required
              rules={validator}
            >
              <InputNumber
                min={1}
                placeholder={t<string>('COURSE.FORM.DURATIONS_PLACEHOLDER')}
                className='w-full'
              />
            </Form.Item>

            <Form.Item
              label={t('COURSE.FORM.DOMAINS_LABEL')}
              name='domain'
              className='!mb-0'
              required
              rules={validator}
            >
              <DomainSelect placeholder={t<string>('COURSE.FORM.DOMAINS_PLACEHOLDER')} />
            </Form.Item>

            <Form.Item
              label={t('COURSE.FORM.OBJECTS_LABEL')}
              name='applicableObjects'
              className='!mb-0'
              required
              rules={validator}
            >
              <Input placeholder={t<string>('COURSE.FORM.OBJECTS_PLACEHOLDER')} />
            </Form.Item>
            <Form.Item
              label={t('COURSE.FORM.LEVELS_LABEL')}
              name='sfiaLevels'
              className='!mb-0'
              required
              rules={validator}
            >
              <LevelSelect placeholder={t<string>('COURSE.FORM.LEVELS_PLACEHOLDER')} />
            </Form.Item>
          </div>

          <div className='flex flex-col mt-4'>
            <Form.Item
              label={t('COURSE.FORM.ASPECTS_LABEL')}
              name='competencyAspects'
              required
              rules={validator}
            >
              <AspectsCheckbox />
            </Form.Item>

            <Form.Item label={t('COURSE.FORM.OVERALL_LABEL')} name='overview' rules={validator}>
              <Input.TextArea placeholder={t<string>('COURSE.FORM.OVERALL_PLACEHOLDER')} rows={3} />
            </Form.Item>

            <Form.Item
              label={t('COURSE.FORM.DESC_LABEL')}
              name='description'
              required
              rules={validator}
            >
              <Input.TextArea placeholder={t<string>('COURSE.FORM.DESC_PLACEHOLDER')} rows={3} />
            </Form.Item>

            <Form.Item
              label={t('COURSE.FORM.COURSE_CONTENT_LABEL')}
              name='courseInformation'
              rules={validator}
            >
              <Input.TextArea
                placeholder={t<string>('COURSE.FORM.COURSE_CONTENT_PLACEHOLDER')}
                rows={5}
              />
            </Form.Item>
          </div>

          <div className='flex justify-end gap-x-4'>
            <Button onClick={handleCancel} className='w-[5rem] font-bold'>
              {t('BUTTON.CANCEL')}
            </Button>
            <Button
              className='w-[5rem] bg-[#FE7743] text-white font-bold'
              loading={isLoading}
              htmlType='submit'
            >
              {t('BUTTON.SAVE')}
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default CreateCourse;
