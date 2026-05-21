import Section1 from "./components/Section1/Section1";
import Section2 from "./components/section2/Section2";

const users = [
  {
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1288&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro: "",
    tag: "Satisfied",
    color: "blue",
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro: "",
    tag: "Underserved",
    color: "red",
  },
  {
    img: "https://images.unsplash.com/photo-1498758536662-35b82cd15e29?q=80&w=1288&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro: "",
    tag: "Underbanked",
    color: "green",
  },
  {
    img: "https://images.unsplash.com/photo-1600275669439-14e40452d20b?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro: "",
    tag: "Underground",
    color: "yellow",
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1669592892297-9635e5c15f36?q=80&w=1364&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro: "",
    tag: "Personality",
    color: "purple",
  },
];

const App = () => {
  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  );
};

export default App;
