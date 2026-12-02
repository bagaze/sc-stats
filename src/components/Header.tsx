import { AppShell, Text, Burger, Group } from "@mantine/core";
import { Link } from "react-router";
import FilmIcon from "../img/film.svg?react";

function Header({ navbarOpened, setNavbarOpened }: Props) {
  return (
    <AppShell.Header p="md">
      <Group h="100%" gap={0} wrap="nowrap">
        <Burger
          opened={navbarOpened}
          onClick={() => setNavbarOpened((o) => !o)}
          hiddenFrom="sm"
          size="sm"
          mr="xl"
        />

        <Link to="/" onClick={() => setNavbarOpened(() => false)}>
          <Group gap="sm">
            <FilmIcon width="3rem" />
            <Text size="xl" fw="bold">
              SC Stats
            </Text>
          </Group>
        </Link>
      </Group>
    </AppShell.Header>
  );
}

export default Header;

interface Props {
  navbarOpened: boolean;
  setNavbarOpened: (value: React.SetStateAction<boolean>) => void;
}
