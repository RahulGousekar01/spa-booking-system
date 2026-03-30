import PageLayout from '../components/common/PageLayout';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Select from '../components/common/Select';

const Dashboard = () => {
  return (
    <PageLayout>
      <div style={{ marginBottom: '16px', display: 'flex', gap: '10px' }}>
        <Input placeholder="Search client..." style={{ width: 200 }} />

        <Select
          placeholder="Filter status"
          style={{ width: 180 }}
          options={[
            { label: 'Confirmed', value: 'confirmed' },
            { label: 'In Progress', value: 'in-progress' },
            { label: 'Cancelled', value: 'cancelled' },
          ]}
        />

        <Button type="primary">Create Booking</Button>
      </div>

      <div
        style={{
          height: '600px',
          border: '1px solid #eee',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        Calendar 
      </div>
    </PageLayout>
  );
};

export default Dashboard;