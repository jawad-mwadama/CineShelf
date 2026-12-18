import SplitText from "../../../@/components/SplitText";

export default function Welcome() {
  return (
    <div className="mx-auto mt-[50%] flex flex-col items-center justify-center sm:mt-[10%]">
      <h2 className="my-3 text-2xl font-bold md:text-5xl">
        <SplitText
          text=" Welcome To Cineshelf"
          className="my-3 text-3xl font-bold md:text-6xl"
        />
      </h2>

      <span className="text-center text-sm italic md:text-lg">
        Tap "Search Movies" to start searching for your favorite movies
      </span>
    </div>
  );
}
