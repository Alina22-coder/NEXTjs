import { getAllCars } from "@/app/services/api.service";
import CarComponent from "../CarComponent/CarComponent";

const CarsComponent = async () => {
  const cars = await getAllCars();

  return (
    <div>
      {cars.map((car) => (
        <CarComponent key={car.id} car={car} />
      ))}
    </div>
  );
};

export default CarsComponent;
