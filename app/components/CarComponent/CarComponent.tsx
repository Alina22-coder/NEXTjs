import { ICar } from "@/app/models/ICar";
import { FC } from "react";

type CarPropType = {
  car: ICar;
};

const CarComponent: FC<CarPropType> = ({ car }) => {
  return (
    <div>
      {car.id} - {car.brand}
    </div>
  );
};

export default CarComponent;
