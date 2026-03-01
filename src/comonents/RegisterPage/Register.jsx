import { useForm } from 'react-hook-form';
import '../RegisterPage/Register.css';

function Register() {
    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = (data) => {
        console.log(data);
    };

  return (
    <div className="center">
      <form onSubmit={handleSubmit(onSubmit)} className="register">
        <h1>Register</h1>
        <input type="text" placeholder="Enter your username" {...register("username", { required: true })} name="username" id="11" />
        <input type="email" placeholder="Enter your email" {...register("email", { required: true })} />
        <input type="password" placeholder="Enter your password" {...register("password", { required: true })} />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;
