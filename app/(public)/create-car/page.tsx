"use client";

import { createCar } from "@/app/services/car/route";

const CreateCarPage = () => {
  return (
    <div className="form">
      <form action={createCar}>
        <div>
          <input type="text" name="brand" placeholder="Brand" />
        </div>
        <div>
          <input type="number" name="price" placeholder="Price" />
        </div>
        <div>
          <input type="number" name="year" placeholder="Year" />
        </div>

        <button type="submit">Create car</button>
      </form>
    </div>
  );
};

export default CreateCarPage;
