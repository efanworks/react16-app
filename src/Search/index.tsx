import depApp from "@efanworks/dep-app";
import _ from "lodash";
import { useLoaderData, useNavigate, useNavigation } from "react-router";

export default function Search() {
  const { searchName } = useLoaderData();

  return (
    <div onClick={() => depApp()}>search-{searchName}</div>
  )
}

