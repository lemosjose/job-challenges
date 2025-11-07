import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { images } from "@/variables/carousel"

const CarouselSize = () => {
  return (
    <Carousel
      opts={{
        align: "start",
        loop: true, 
      }}
      className="w-full max-w-2xl mx-auto"
    >
      <CarouselContent>
        {images.map((imagePath, index) => (
          <CarouselItem key={index}> 
            <div className="p-1">
              <img src={imagePath} 
                alt={`Slide ${index + 1}`}
                className="w-full h-full object-cover rounded-md" 
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden sm:flex" />
      <CarouselNext className="hidden sm:flex" />
    </Carousel>
  );
};

export default CarouselSize;