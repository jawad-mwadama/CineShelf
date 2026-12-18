import SplitText from "../../../@/components/SplitText";

export default function Welcome() {
  return (
    <div className="mx-auto flex flex-col items-center justify-center">
      <h2>
        <SplitText
          text=" Welcome To Cine-shelf"
          className="my-3 text-2xl font-bold md:text-5xl"
        />
      </h2>

      <span className="text-center italic">
        Tap "Search Movies" to start searching for your favorite movies
      </span>
    </div>
  );
}
