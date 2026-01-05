import { Card } from 'antd';

interface CourseDetailInfoCardProps {
  title: string;
  content: string;
  HTMLContent: React.FC<{ content: string; className?: string }>;
  contentClassName: string;
}

const CourseDetailInfoCard = ({
  title,
  content,
  HTMLContent,
  contentClassName,
}: CourseDetailInfoCardProps) => {
  return (
    <Card className='border-none'>
      <h3 className='text-base xs:text-lg sm:text-xl md:text-2xl font-semibold text-[#02185B] mb-2 xs:mb-3 sm:mb-4'>
        {title}
      </h3>

      <HTMLContent content={content} className={contentClassName} />
    </Card>
  );
};

export default CourseDetailInfoCard;
