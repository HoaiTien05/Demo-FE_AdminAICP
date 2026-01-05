import { FileImageFilled } from '@ant-design/icons';
import { Upload, Button, Image } from 'antd';
import { UploadFile } from 'antd/es/upload/interface';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const { Dragger } = Upload;

interface ThumbnailUploadProps {
  value?: UploadFile[];
  onChange?: (fileList: UploadFile[]) => void;
  maxCount?: number;
}

export const ThumbnailUpload: React.FC<ThumbnailUploadProps> = ({
  value = [],
  onChange,
  maxCount = 1,
}) => {
  const { t } = useTranslation();
  const [preview, setPreview] = useState<string | null>(null);

  const handleChange = (info: any) => {
    const fileList = info.fileList.slice(0, maxCount);

    // Tạo preview
    const lastFile = fileList[fileList.length - 1];
    if (lastFile && lastFile.originFileObj) {
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target?.result as string);
      reader.readAsDataURL(lastFile.originFileObj);
    } else {
      setPreview(null);
    }

    onChange?.(fileList);
  };

  const draggerProps = {
    name: 'file',
    multiple: false,
    beforeUpload: () => false,
  };

  return (
    <div>
      <Dragger
        {...draggerProps}
        fileList={value}
        onChange={handleChange}
        maxCount={maxCount}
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

      {preview && (
        <div className='mt-4'>
          <Image src={preview} alt='Preview' width={150} />
        </div>
      )}
    </div>
  );
};
