import { useState } from 'react'
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';

function App() {
  const [name, setName] = useState('')

  const { register, handleSubmit, watch, formState: { errors, isSubmitting }, reset, } = useForm();

  const onSubmit = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    if (data.age < 18) {
      toast.error("BRO PLEASE LEAVE, YOU ARE UNDERAGE!");
    }
    else if (data.password !== data.confirmPassword) {
      toast.error("Passwords do not match!");
    }
    else {
      reset();
      console.log(data);
      toast.success("Welcome aboard, " + data.name + "!");
    }
  };


  const onError = (errors) => {
    if (errors.name) {
      toast.error(errors.name.message);
      toast.error(errors.age.message);
    }
  };


  const handleChange = (e) => {
    e.preventDefault();
    setName("")

    console.log(name);
  }

  return (
    <div className="flex items-center justify-center h-screen w-screen bg-gray-700">

      <form onSubmit={handleSubmit(onSubmit, onError)} className="flex flex-col items-center justify-center gap-5 bg-gray-400 w-150 h-150 p-5 rounded-2xl text-white">
        <div className="flex flex-col gap-3">
          <label htmlFor="name" className="text-xl">Name: </label>
          <input disabled={isSubmitting} {...register("name", { required: "Please enter your name" })} type="text" id="name" placeholder="Enter name" className="outline-none text-black bg-white placeholder:text-gray-500 p-3 rounded-2xl" />
          <label htmlFor="age" className="text-xl">Age: </label>
          <input disabled={isSubmitting} {...register("age", { required: "Please enter your age" })} type="number" id="age" placeholder="Enter age" className="outline-none text-black bg-white placeholder:text-gray-500 p-3 rounded-2xl" />
          <label htmlFor="pass" className="text-xl">Password: </label>
          <input disabled={isSubmitting} {...register("password", { required: "Please enter your password" })} type="password" id="pass" placeholder="Enter password" className="outline-none text-black bg-white placeholder:text-gray-500 p-3 rounded-2xl" />
          <label htmlFor="conpass" className="text-xl">Confirm password: </label>
          <input disabled={isSubmitting} {...register("confirmPassword", { required: "Please confirm your password" })} type="password" id="conpass" placeholder="Confirm password" className="outline-none text-black bg-white placeholder:text-gray-500 p-3 rounded-2xl" />
        </div>
        <button className="bg-gray-700 p-5 rounded-2xl text-2xl">{isSubmitting ? "Loading..." : "Submit"}</button>
      </form>
    </div>
  )
}

export default App