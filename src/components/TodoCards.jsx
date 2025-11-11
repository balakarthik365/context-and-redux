import { useEffect, useState } from "react";
import { FaTrashAlt } from "react-icons/fa";
import Loader from "./Loader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CiBookmarkCheck } from "react-icons/ci";
import { useDispatch } from "react-redux";
import { markedAsImportant, unMark } from "../store/importantSlice";
import { useSelector } from "react-redux";
const TodoCards = ({
  title,
  id,
  deleteHandler,
  activeAccordion,
  setActiveAccordion,
}) => {
  const dispatch = useDispatch();
  let [deleteData, setDeleteData] = useState(false);
  const isMarked = useSelector((state) =>
    state.markAsImportant.items.some((item) => item.id === id)
  );
  const markedImpHanlder = () => {
    if (isMarked) {
      dispatch(unMark(id));
    } else {
      dispatch(markedAsImportant({ id, title }));
    }
  };
  const handleDelete = async () => {
    setDeleteData(true);
    await deleteHandler(id); // parent should await axios delete and dispatch(removeTodo)
    setDeleteData(false);
  };
  // useEffect(() => {
  //   if (mark === true) {
  //     dispatch(markedAsImportant({ title, id, mark }));
  //   }
  // }, [mark]);
  return (
    <>
      {/* <div className="mb-2 border border-neutral-300 rounded-md p-3 text-neutral-800 flex items-center justify-between hover:shadow-sm hover:cursor-pointer hover:bg-neutral-50">
        <h1 className="text-md font-semibold">{title}</h1>
        {!deleteData ? (
          <FaTrashAlt
            onClick={handleDelete}
            className=" hover:text-red-800 hover:text-xl"
          />
        ) : (
          <Loader />
        )}
      </div> */}
      <Accordion
        className="border my-2 border-neutral-300 rounded-md text-neutral-800 hover:shadow-sm hover:cursor-pointer hover:bg-neutral-50"
        type="single"
        collapsible
        value={activeAccordion}
        onValueChange={setActiveAccordion}
      >
        <AccordionItem value={id.toString()}>
          <AccordionTrigger className="p-3">
            <h1 className="text-md font-semibold">{title}</h1>
          </AccordionTrigger>
          <AccordionContent className="border-t p-3 font-bold">
            <p>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. facere
              et harum!
            </p>
            <div className="flex items-center justify-between">
              <button
                onClick={markedImpHanlder}
                className={
                  isMarked
                    ? "mt-2 flex items-center gap-1 text-orange-500 border border-orange-300 hover:cursor-pointer hover:bg-orange-300 hover:text-white p-2 rounded-lg"
                    : "mt-2 flex items-center gap-1 text-green-800 border border-green-800 hover:cursor-pointer hover:bg-green-800 hover:text-white p-2 rounded-lg"
                }
              >
                {isMarked ? "UnMark" : "Mark as Important"}

                <CiBookmarkCheck />
              </button>
              {!deleteData ? (
                <button
                  onClick={handleDelete}
                  className="mt-2 flex items-center gap-1 text-red-800 border border-red-800 hover:cursor-pointer hover:bg-red-800 hover:text-white p-2 rounded-lg"
                >
                  Delete
                  <FaTrashAlt />
                </button>
              ) : (
                <Loader />
              )}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </>
  );
};

export default TodoCards;
