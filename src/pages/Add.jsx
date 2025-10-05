import { useState } from "react";
import { useForm } from "react-hook-form"; // fixed import
import AddProvider from "../context/AddProvider";
import { nanoid } from "nanoid";

const Add = () => {
  const [data , setdata ] = useState(AddProvider)
  const { register, handleSubmit , reset } = useForm();
  

  const SubmitHandler = (add) => {
    add.id = nanoid();
    setdata([...data , add]);
    reset()
    
    
  };

  return (
    <form
      onSubmit={handleSubmit(SubmitHandler)}
      className="flex flex-col justify-center items-center h-screen bg-gray-100"
    >
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Add Movie</h1>

        {/* Movie Name */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Movie Name</label>
          <input
            {...register("title")}
            type="text"
            placeholder="Enter movie name"
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>

        {/* Genre */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Genre</label>
          <input
            {...register("genre")}
            type="text"
            placeholder="Enter genre"
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>

        {/* Release Year */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Release Year</label>
          <input
            {...register("year")}
            type="number"
            placeholder="Enter release year"
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>

        {/* Photo URL */}
        <div className="mb-6">
          <label className="block text-gray-700 mb-2">Photo URL</label>
          <input
            {...register("image")}
            type="url"
            placeholder="Enter image URL"
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-orange-500 text-white p-3 rounded hover:bg-orange-600 transition cursor-pointer"
        >
          Add Movie
        </button>
      </div>
    </form>
  );
};

export default Add;
