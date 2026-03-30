import { Button as AntButton } from 'antd';

const Button = ({ children, type = 'primary', ...props }) => {
  return (
    <AntButton type={type} {...props}>
      {children}
    </AntButton>
  );
};

export default Button;