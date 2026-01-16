import Home from "../pages/homeComponent.jsx";
import StudentForm from "../pages/StudentForm.jsx";
import { Switch, Route } from "react-router-dom";

function Routes() {
  return (
    <Routes>
      <Switch>
      <Route exact path="/" component={Home} />
      <Route exact path="/StudentForm" component={StudentForm} />
    </Switch>
    </Routes>
  );
}

export default Routes;