import { AppShell, Stack, Text, Button, Center } from "@mantine/core";
import { Link } from "react-router";
import { USERLIST_IDS } from "../config/consts";

function Navbar({ setNavbarOpened }: Props) {
  const renderListLinks = Object.keys(USERLIST_IDS)
    .sort()
    .reverse()
    .map((k) => (
      <Button
        key={k}
        component={Link}
        to={`/list/${k}`}
        variant="default"
        onClick={() => setNavbarOpened(() => false)}
      >
        {k}
      </Button>
    ));

  return (
    <AppShell.Navbar p="md">
      <Stack gap="xs">
        <Center>
          <Text fw="bold">Vu au cinéma en ...</Text>
        </Center>
        {renderListLinks}
      </Stack>
    </AppShell.Navbar>
  );
}

export default Navbar;

interface Props {
  setNavbarOpened: (value: React.SetStateAction<boolean>) => void;
}
