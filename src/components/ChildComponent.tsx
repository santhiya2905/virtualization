type CountProps = {
  count: number;
  onCountChange: (count: number) => void;
};

const ChildComponent = ({ count, onCountChange }: CountProps) => {
  const handleClick = () => {
    onCountChange(count + 1);
  };

  return (
    <button onClick={handleClick}>
      Click Counter
    </button>
  );
};

export default ChildComponent;