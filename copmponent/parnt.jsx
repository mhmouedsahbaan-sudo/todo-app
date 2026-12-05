import { useState, useEffect } from "react";
import { Outlet, Link } from "react-router";
import Container from "@mui/material/Container";
export default function Parnt() {
  const [cards, setcards] = useState(() => {
    const newDate = localStorage.getItem("cards");
    return newDate
      ? JSON.parse(newDate)
      : [
          {
            id: 1,
            title: "Plants",
            description: "Plants are essential for all life.",
            cheaked: false,
            isCompleted: false,
          },
          {
            id: 2,
            title: "Animals",
            description: "Animals are a part of nature.",
            cheaked: false,
            isCompleted: false,
          },
          {
            id: 3,
            title: "Humans",
            description: "Humans depend on plants and animals for survival.",
            cheaked: false,
            isCompleted: false,
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem("cards", JSON.stringify(cards));
  }, [cards]);
  const [opens, setopens] = useState({ open: false, id: null });
  const [add, setadd] = useState("");
  const [edting, setedeting] = useState(null);
  //دالة دة بتقلب اللي الايقون من صح لي خطأ والعكس
  function handleToggleComplete(id) {
    setcards((items) =>
      items.map((ids) =>
        ids.id === id ? { ...ids, isCompleted: !ids.isCompleted } : ids,
      ),
    );
  }
  // دالة دة بتجيب كل العنصر اللي قائمة عشان نعمل بيها تعديل
  function saveEdit(e) {
    e.preventDefault();
    setcards((card) =>
      card.map((items) => (items.id === edting.id ? { ...edting } : items)),
    );
    setedeting(null);
  }
  //  الحذف
  function Delte() {
    setcards((card) => card.filter((items) => items.id !== opens.id));
    setopens({ opens: false, id: null });
  }
  // دالة الاضافة
  function adding(e) {
    e.preventDefault();
    if (add.trim() === "") return;
    const newcard = [
      ...cards,
      {
        id: Date.now(),
        title: add,
        description: "",
        cheaked: false,
        isCompleted: false,
      },
    ];
    setcards(newcard);
    // localStorage.setItem("cards", JSON.stringify(newcard));
  }
  useEffect(() => console.log("hello"));
  return (
    <Container sx={{ backgroundColor: "#ddd", padding: "10px" }} maxWidth="sm">
      <div className="links">
        <button>
          <Link to={"/"}>الكل</Link>
        </button>
        <button>
          <Link to={"List2"}>المنجز</Link>
        </button>
        <button>
          <Link to={"List3"}>الغير منجز</Link>
        </button>
      </div>
      <Outlet
        context={{
          opens,
          setopens,
          edting,
          setedeting,
          saveEdit,
          handleToggleComplete,
          cards,
          setcards,
          Delte,
          add,
          setadd,
          adding,
        }}
      />
    </Container>
  );
}
