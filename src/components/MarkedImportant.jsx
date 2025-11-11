import { useSelector } from "react-redux";
const MarkedImportant = () => {
  const { items } = useSelector((state) => state.markAsImportant);
  console.log(items.length);
  return (
    <>
      <div className="container">
        <div className="mt-5 w-[450px] mx-auto">
          <h1 className="text-2xl text-green-800 font-bold ">Important Tasks</h1>
           
            {items.length === 0 ? (
              <p className="text-neutral-600">No important tasks marked.</p>
            ) : (
              items.map((item) => (
                <div key={item.id}>
                  <h2 className="p-3 border my-2 border-neutral-300 rounded-md text-neutral-800 hover:shadow-sm hover:cursor-pointer hover:bg-neutral-50">
                    {item.title}
                  </h2>
                </div>
              ))
            )}  
        </div>
      </div>
    </>
  );
};

export default MarkedImportant;
