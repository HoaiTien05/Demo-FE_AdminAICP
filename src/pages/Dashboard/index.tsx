import {
  RiseOutlined,
  FallOutlined,
  TeamOutlined,
  TrophyOutlined,
  WarningOutlined,
  BulbOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  DownloadOutlined,
  MenuFoldOutlined,
} from '@ant-design/icons';
import {
  Layout,
  Select,
  Button,
  Card,
  Row,
  Col,
  Table,
  Dropdown,
  Tooltip as AntdTooltip,
} from 'antd';
import { useEffect, useState } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';

const { Header, Content } = Layout;

const Dashboard = () => {
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const trendData = [
    { month: 'Jan', Mindset: 2.5, Skillset: 2.2, Toolset: 2.0 },
    { month: 'Feb', Mindset: 2.8, Skillset: 2.5, Toolset: 2.3 },
    { month: 'Mar', Mindset: 3.6, Skillset: 3.9, Toolset: 2.7 },
    { month: 'Apr', Mindset: 3.2, Skillset: 2.3, Toolset: 2.1 },
    { month: 'May', Mindset: 4.0, Skillset: 3.8, Toolset: 3.6 },
    { month: 'Jun', Mindset: 4.5, Skillset: 4.2, Toolset: 4.0 },
  ];

  const criteriaData = [
    { name: 'Tư duy phản biện', value: 85 },
    { name: 'Tự học và thích ứng', value: 78 },
    { name: 'Nhận thức về đạo đức và thiên kiến với AI', value: 72 },
    { name: 'Kỹ năng giải quyết vấn đề', value: 68 },
    { name: 'Kỹ năng hiểu - phân tích - viết prompt', value: 62 },
    { name: 'Đánh giá và ứng dụng AI', value: 58 },
  ];

  interface TickProps {
    x: number;
    y: number;
    payload: { value: string };
  }

  const CustomTick = ({ x, y, payload }: TickProps) => {
    if (screenWidth < 940) return <></>;

    const value = payload?.value ?? '';
    const maxChars = screenWidth <= 1600 ? 8 : 100;
    const displayText = value.length > maxChars ? value.slice(0, maxChars) + '…' : value;

    return (
      <g transform={`translate(${x},${y + 10})`}>
        <AntdTooltip title={value}>
          <text x={0} y={0} dy={16} textAnchor='middle' fill='#6b7280' fontSize={12}>
            {displayText}
          </text>
        </AntdTooltip>
      </g>
    );
  };
  return (
    <Layout className='min-h-screen'>
      <Content className='p-6 !bg-[#f5f5f5]'>
        <Card
          title={
            <div className='w-full'>
              <div className='hidden lg:flex justify-between items-center my-6'>
                <div className='flex gap-3 items-center'>
                  <h1 className='text-2xl font-semibold text-foreground'>
                    Bảng điều khiển Tăng trưởng Năng lực AI
                  </h1>

                  <Select defaultValue='lastQuarter' className='w-[150px]'>
                    <Select.Option value='lastQuarter'>Quý trước</Select.Option>
                    <Select.Option value='lastMonth'>Tháng trước</Select.Option>
                  </Select>

                  <Select defaultValue='allUsers' className='w-[150px]'>
                    <Select.Option value='allUsers'>Tất cả người dùng</Select.Option>
                    <Select.Option value='active'>Đang hoạt động</Select.Option>
                    <Select.Option value='inactive'>Không hoạt động</Select.Option>
                  </Select>
                </div>

                <Button type='primary' icon={<DownloadOutlined />}>
                  Export
                </Button>
              </div>

              <div className='lg:hidden flex justify-between items-center my-4'>
                <h1 className='text-xl font-semibold'>Bảng điều khiển Tăng trưởng Năng lực AI</h1>

                <Dropdown
                  trigger={['click']}
                  menu={{
                    items: [
                      {
                        key: '1',
                        label: (
                          <Select defaultValue='lastQuarter' className='w-full'>
                            <Select.Option value='lastQuarter'>Quý trước</Select.Option>
                            <Select.Option value='lastMonth'>Tháng trước</Select.Option>
                          </Select>
                        ),
                      },
                      {
                        key: '2',
                        label: (
                          <Select defaultValue='allUsers' className='w-full'>
                            <Select.Option value='allUsers'>Tất cả người dùng</Select.Option>
                            <Select.Option value='active'>Đang hoạt động</Select.Option>
                            <Select.Option value='inactive'>Không hoạt động</Select.Option>
                          </Select>
                        ),
                      },
                      {
                        key: '3',
                        label: (
                          <Button type='primary' block icon={<DownloadOutlined />}>
                            Export
                          </Button>
                        ),
                      },
                    ],
                  }}
                >
                  <Button icon={<MenuFoldOutlined />} />
                </Dropdown>
              </div>
            </div>
          }
          styles={{ body: { background: '#fafafa' } }}
        >
          <Row gutter={[16, 16]} className='mb-6'>
            <Col xs={24} sm={24} md={12} lg={12} xl={6}>
              <Card className='border border-border hover:shadow-lg transition-shadow'>
                <div className='flex items-start justify-between'>
                  <div>
                    <p className='text-muted-foreground text-sm mb-1'>
                      Tỷ lệ tăng trường trung bình
                    </p>
                    <h2 className='text-2xl font-bold text-foreground mb-1'>+22%</h2>
                    <div className='flex items-center gap-1 text-success text-sm'>
                      <ArrowUpOutlined style={{ fontSize: 16, color: '#21c45d' }} />
                      <span style={{ color: '#21c45d' }}>+2% vs last period</span>
                    </div>
                  </div>
                  <div className='w-12 h-12 rounded-lg bg-success-light flex items-center justify-center'>
                    <RiseOutlined
                      className='text-success'
                      style={{
                        fontSize: 24,
                        backgroundColor: '#dcfce7',
                        color: '#21c45d',
                        padding: 8,
                        borderRadius: '10px',
                      }}
                    />
                  </div>
                </div>
              </Card>
            </Col>

            <Col xs={24} sm={24} md={12} lg={12} xl={6}>
              <Card className='border border-border hover:shadow-lg transition-shadow'>
                <div className='flex items-start justify-between'>
                  <div>
                    <p className='text-muted-foreground text-sm mb-1'>Nhóm cải thiện lớn nhất</p>
                    <h2 className='text-2xl font-bold text-foreground mb-1'>Skillset</h2>
                    <div className='flex items-center gap-1 text-info text-sm'>
                      <ArrowUpOutlined style={{ fontSize: 16, color: '#21c45d' }} />
                      <span>FTDI Cohort</span>
                    </div>
                  </div>
                  <div className='w-12 h-12 rounded-lg bg-info-light flex items-center justify-center'>
                    <TrophyOutlined
                      className='text-info'
                      style={{
                        fontSize: 24,
                        backgroundColor: '#e0e8ff',
                        color: '#4f47e6',
                        padding: 8,
                        borderRadius: '10px',
                      }}
                    />
                  </div>
                </div>
              </Card>
            </Col>

            <Col xs={24} sm={24} md={12} lg={12} xl={6}>
              <Card className='border border-border hover:shadow-lg transition-shadow'>
                <div className='flex items-start justify-between'>
                  <div>
                    <p className='text-muted-foreground text-sm mb-1'>Nhóm cải thiện ít nhất</p>
                    <h2 className='text-2xl font-bold text-foreground mb-1'>Toolset</h2>
                    <div className='flex items-center gap-1 text-warning text-sm'>
                      <ArrowDownOutlined style={{ fontSize: 16, color: '#f04343' }} />
                      <span style={{ color: '#f04343' }}>Đáng chú ý</span>
                    </div>
                  </div>
                  <div className='w-12 h-12 rounded-lg bg-warning-light flex items-center justify-center'>
                    <WarningOutlined
                      className='text-warning'
                      style={{
                        fontSize: 24,
                        backgroundColor: '#ffedd6',
                        color: '#eb5a0c',
                        padding: 8,
                        borderRadius: '10px',
                      }}
                    />
                  </div>
                </div>
              </Card>
            </Col>

            <Col xs={24} sm={24} md={12} lg={12} xl={6}>
              <Card className='border border-border hover:shadow-lg transition-shadow'>
                <div className='flex items-start justify-between'>
                  <div>
                    <p className='text-muted-foreground text-sm mb-1'>Tổng số lượng người dùng</p>
                    <h2 className='text-2xl font-bold text-foreground mb-1'>248</h2>
                    <div className='flex items-center gap-1 text-sm'>
                      <ArrowUpOutlined style={{ fontSize: 16, color: '#21c45d' }} />
                      <span style={{ color: '#21c45d' }}>+18 new registrations</span>
                    </div>
                  </div>
                  <div className='w-12 h-12 rounded-lg flex items-center justify-center'>
                    <TeamOutlined
                      className='text-primary'
                      style={{
                        fontSize: 24,
                        backgroundColor: '#dbebff',
                        color: '#2664eb',
                        padding: 8,
                        borderRadius: '10px',
                      }}
                    />
                  </div>
                </div>
              </Card>
            </Col>
          </Row>

          <Card title='Xu hướng tăng trưởng theo thời gian' className='border border-border mb-6'>
            <ResponsiveContainer width='100%' height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray='3 3' stroke='#e5e7eb' />
                <XAxis dataKey='month' stroke='#6b7280' />
                <YAxis stroke='#6b7280' domain={[0, 5]} />
                <Tooltip />
                <Legend />
                <Line type='monotone' dataKey='Mindset' stroke='#3b82f6' strokeWidth={2} />
                <Line type='monotone' dataKey='Skillset' stroke='#1d4ed8' strokeWidth={2} />
                <Line type='monotone' dataKey='Toolset' stroke='#9ca3af' strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card title='Xu hướng tăng trưởng theo tiêu chí' className='border border-border mb-6'>
            <ResponsiveContainer width='100%' height={300}>
              <BarChart data={criteriaData}>
                <CartesianGrid strokeDasharray='3 3' stroke='#e5e7eb' />
                <XAxis
                  dataKey='name'
                  stroke='#6b7280'
                  height={50}
                  interval={0}
                  tick={screenWidth < 940 ? false : CustomTick}
                />
                <YAxis
                  label={{
                    value: 'Growth Percentage (%)',
                    angle: -90,
                    position: 'insideLeft',
                    offset: 0,
                    style: { textAnchor: 'middle', fill: '#6b7280' },
                  }}
                  stroke='#6b7280'
                />
                <Tooltip />
                <Bar dataKey='value' radius={[4, 4, 0, 0]}>
                  {criteriaData.map((entry, index) => {
                    const colors = [
                      '#10b981',
                      '#3b82f6',
                      '#8b5cf6',
                      '#a855f7',
                      '#f59e0b',
                      '#ef4444',
                    ];
                    return <Cell key={`cell-${index}`} fill={colors[index]} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card
            title={
              <div className='flex items-center gap-2'>
                <BulbOutlined
                  className='text-warning'
                  style={{
                    fontSize: 20,
                    backgroundColor: '#fffac4',
                    color: '#c98b04',
                    padding: 8,
                    borderRadius: '10px',
                  }}
                />
                <span>Thông tin chi tiết & Khuyến nghị từ AI</span>
              </div>
            }
            className='border border-border mb-6'
          >
            <div className='space-y-3'>
              <div className='p-4 bg-blue-50 rounded-lg border-l-4 border-primary'>
                <p className='text-foreground'>
                  FT02 đạt mức tăng trưởng +22%, chủ yếu nhờ cải thiện khả năng Tư duy Phân tích.
                </p>
              </div>
              <div
                className='p-4 rounded-lg border-l-4 border-primary'
                style={{ backgroundColor: '#fff7ed' }}
              >
                <p className='text-foreground'>
                  Bộ công cụ vẫn chưa phát triển đầy đủ – khuyến nghị đào tạo về Công cụ Tự động hóa
                  cho tất cả
                </p>
              </div>
              <div className='p-4 bg-green-50 rounded-lg border-l-4 border-primary'>
                <p className='text-foreground'>
                  Điểm Mindset cho thấy sự cải thiện ổn định ở tất cả các phòng ban (trung bình
                  +18%).
                </p>
              </div>
            </div>
          </Card>
        </Card>
      </Content>
    </Layout>
  );
};

export default Dashboard;
