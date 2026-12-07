import { useState, useEffect } from "react";
import { Outlet, Link } from "react-router";
import Container from "@mui/material/Container";
import FilledAlerts from "./tooast.jsx";
export default function Parnt() {
  const [cards, setcards] = useState(() => {
    const newDate = localStorage.getItem("cards");
    return newDate ? JSON.parse(newDate) : [];
  });
  const [opens, setopens] = useState({ open: false, id: null });
  const [add, setadd] = useState("");
  const [edting, setedeting] = useState(null);
  const [don, setdon] = useState({ stats: false, masges: "" });
  setTimeout(() => {
    if (don.stats === true) {
      setdon(false);
    }
  }, 3000);
  useEffect(() => {
    localStorage.setItem("cards", JSON.stringify(cards));
  }, [cards]);

  //دالة دة بتقلب اللي الايقون من صح لي خطأ والعكس
  function handleToggleComplete(id) {
    const target = cards.find((card) => card.id === id);
    if (!target) return;
    const completd = !target.isCompleted;
    setcards((items) =>
      items.map((ids) =>
        ids.id === id ? { ...ids, isCompleted: completd } : ids,
      ),
    );

    setdon({
      stats: true,
      masges: completd ? "تم اكمال المهمة بنجاح" : "تم الغاء اكمال المهمة",
    });
  }
  // دالة دة بتجيب كل العنصر اللي قائمة عشان نعمل بيها تعديل
  function saveEdit(e) {
    e.preventDefault();
    setcards((card) =>
      card.map((items) => (items.id === edting.id ? { ...edting } : items)),
    );
    setedeting(null);
    setdon({ stats: true, masges: "تم التعديل بنجاح" });
  }
  //  الحذف
  function Delte() {
    setcards((card) => card.filter((items) => items.id !== opens.id));
    setopens({ opens: false, id: null });
    setdon({ stats: true, masges: "تم الحذف بنجاح" });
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
        isCompleted: false,
      },
    ];
    setcards(newcard);
    setadd("");
    setdon({ stats: true, masges: "تم الأضافة بنجاح" });
    // localStorage.setItem("cards", JSON.stringify(newcard));
  }

  return (
    <>
      <Container sx={{ marginTop: "50px" }} maxWidth="sm">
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
      {don.stats ? <FilledAlerts mseges={don.masges} /> : null}
    </>
  );
}
