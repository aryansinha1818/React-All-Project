import { useForm } from "react-hook-form";

const App = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();
  const delay = (d) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve();
      }, d * 1000);
    });
  };

  const onSubmit = async (data) => {
    await delay(4);
    console.log(data);
  };
  return (
    <>
      {isSubmitting && <div>Loading...</div>}
      <div className="container">
        <form action="" onSubmit={handleSubmit(onSubmit)}>
          <input placeholder="username" type="text" {...register("username")} />
          <input
            placeholder="password"
            type="text"
            {...register("password", {
              required: true,
              minLength: { value: 3, message: "Min length is 3" },
              maxLength: { value: 8, message: "Max is 8" },
            })}
          />
          {errors.password && <div>There is some errors in username</div>}
          <input
            disabled={isSubmitting}
            placeholder=""
            type="submit"
            value="submit"
          />
        </form>
      </div>
    </>
  );
};

export default App;
