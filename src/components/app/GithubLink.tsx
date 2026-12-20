import { IconButton, Link } from "@chakra-ui/react";
import { FaGithub } from "react-icons/fa";

export function GithubLink() {
  return (
    <Link
      href="https://github.com/Netetra/efsim2d.git"
      target="_blank"
      rel="noopener noreferrer"
    >
      <IconButton size="md">
        <FaGithub />
      </IconButton>
    </Link>
  );
}
