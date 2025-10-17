import "./App.css";
import ColorChanger from "./Components/ColorChanger";
import ContactCard from "./Components/ContactCard";
import Friends from "./Components/Friends";
import type { ContactType } from "./types/types";

const conatct1: ContactType = {
  name: "John Doe",
  id: 1,
  dob: "1990-01-01",
  salary: 50000,
  isActive: true,
  isFiler: true,
};
const conatct2: ContactType = {
  name: "Jane Smith",
  id: 2,
  dob: "1985-05-15",
  salary: 50000,
  isActive: false,
  isFiler: false,
};

function App() {
  return (
    <>
      <div className="flex flex-col gap-7">
        <ColorChanger />
        <Friends />
        <div className="flex gap-7">
          <ContactCard contact={conatct1} />
          <ContactCard contact={conatct2} />
        </div>
      </div>
    </>
  );
}

export default App;
