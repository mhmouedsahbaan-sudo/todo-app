import CheckIcon from "@mui/icons-material/Check";
import { useMemo } from "react";
import ClearIcon from "@mui/icons-material/Clear";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Button from "@mui/material/Button";
import { useOutletContext } from "react-router";
export default function List3() {
  const {
    Delte,
    saveEdit,
    edting,
    setedeting,
    handleToggleComplete,
    cards,
    opens,
    setopens,
  } = useOutletContext();
  const filtering = useMemo(() => {
    return cards.filter((items) => {
      console.log(cards, "my items");
     return items.isCompleted === true;
    });
  }, [cards]);

  return (
    <>
      {filtering.map(function (items) {
        return (
          <div className="parnt" key={items.id}>
            <div>
              <p>{items.title}</p>
              <p>{items.description}</p>
            </div>
            <div>
              <Button
                onClick={() => setopens({ open: true, id: items.id })}
                startIcon={
                  <DeleteIcon
                    sx={{
                      color: "white",
                      backgroundColor: "red",
                      padding: "5px",
                      borderRadius: "50%",
                    }}
                  />
                }
              ></Button>
              <Button
                onClick={() => {
                  const selcted = { ...items, isopening: true };
                  setedeting(selcted);
                }}
                startIcon={
                  <EditIcon
                    sx={{
                      color: "white",
                      backgroundColor: "blue",
                      padding: "5px",
                      borderRadius: "50%",
                    }}
                  />
                }
              ></Button>
              <IconButton
                aria-label="toggle status"
                color={items.isCompleted ? "success" : "error"}
                onClick={() => handleToggleComplete(items.id)}
              >
                {items.isCompleted ? (
                  <CheckIcon
                    sx={{
                      backgroundColor: "green",
                      color: "white",
                      padding: "2px",
                      borderRadius: "50%",
                    }}
                  />
                ) : (
                  <ClearIcon
                    sx={{
                      backgroundColor: "red",
                      color: "white",
                      padding: "2px",
                      borderRadius: "50%",
                    }}
                  />
                )}
              </IconButton>
            </div>
          </div>
        );
      })}
      {edting?.isopening && (
        <div className="shdow" onClick={() => setedeting(null)}>
          <form
            className="frist"
            onSubmit={saveEdit}
            onClick={(e) => e.stopPropagation()}
          >
            <input
              type="text"
              value={edting.title}
              onChange={(e) =>
                setedeting((prv) => ({ ...prv, title: e.target.value }))
              }
            />
            <input
              type="text"
              value={edting.description}
              onChange={(e) =>
                setedeting((prv) => ({ ...prv, description: e.target.value }))
              }
            />

            <Button type="submit">send</Button>
          </form>
        </div>
      )}

      {opens.open && (
        <div className="shdow" onClick={() => setopens({ open: false })}>
          <div onClick={(e) => e.stopPropagation()} className="frist">
            <p className="massges">هل انت متاكد من حذف هذة المهمة لايمكن الترجع بعد الحذف</p>
            <div className="btn">
              <button onClick={() => Delte()}>Confirm</button>
              <button onClick={() => setopens({ open: false, id: null })}>
                إلغاء 
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
