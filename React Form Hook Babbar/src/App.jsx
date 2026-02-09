import { useForm } from "react-hook-form";
import "./App.css";

const App = () => {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => console.log(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label>Name </label>
      <input
        {...register("username", {
          required: true,
          minLength: { value: 3, message: "MinLen should at least be 3" },
          maxLength: 20,
        })}
      />
      {errors.username && <p>{errors.username.message}</p>}
      <br />
      <label>Age </label>
      <input {...register("age")} />
      <br />
      <label>Contact </label>
      <input {...register("contact")} />
      <br />
      <button type="submit">Submit</button>
    </form>
  );
};

export default App;
