import { Select as AntSelect } from 'antd';

const Select = ({ options = [], ...props }) => {
  return <AntSelect options={options} {...props} />;
};

export default Select;