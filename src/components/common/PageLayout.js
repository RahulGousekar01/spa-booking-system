import { Layout } from 'antd';

const { Header, Content } = Layout;

const PageLayout = ({ children }) => {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ color: '#fff', fontSize: '18px' }}>
        SPA Booking System
      </Header>
      <Content style={{ padding: '16px' }}>
        {children}
      </Content>
    </Layout>
  );
};

export default PageLayout;