import styles from './Input.module.css';

interface PropTypes {
  label?: string; 
  name: string;
  id: string; 
  type?: string; 
  required?: boolean; 
  placeholder?: string; 
  className?: string; 
}

const Input = (props: PropTypes) => {
  const {label, name, id, type = 'text', required=false, placeholder, className} = props; 

  return (
    <label htmlFor={label} className={styles.label}>
      {label}
      <input 
      type={type} 
      name={name}
      id={id} 
      required={required} 
      placeholder={placeholder} 
      className={`${styles.input} ${className}` }/>
    </label>
  ); 
}

export default Input; 