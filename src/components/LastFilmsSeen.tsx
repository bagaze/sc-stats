import { Stack, Title, Text, Table } from "@mantine/core";
import { UserListData } from "../gql/stats";
import DateDone from "./DateDone";
import StarRating from "./StarRating";

export default function LastFilmsSeen({ data }: Props) {
  if (!data) {
    return (
      <Stack gap="md">
        <Title order={1}>Erreur</Title>
        <Text>Liste vide</Text>
      </Stack>
    );
  } else {
    const rows = data.userList.productsList.items.map((el) => (
      <Table.Tr key={el.product.id}>
        <Table.Td>
          <a
            className="movie-title"
            href={`https://www.senscritique.com/${el.product.url}`}
            rel="noreferrer"
            target="_blank"
          >
            {el.product.title}
          </a>
        </Table.Td>
        <Table.Td>
          <StarRating rating={el.product.otherUserInfos.rating} />
        </Table.Td>
        <Table.Td>
          <DateDone data={el.product.otherUserInfos.dateDone} />
        </Table.Td>
        <Table.Td>{el.annotation}</Table.Td>
      </Table.Tr>
    ));
    return (
      <>
        <Title order={3}>Liste complète</Title>
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Titre</Table.Th>
              <Table.Th>Note</Table.Th>
              <Table.Th>Vu le</Table.Th>
              <Table.Th>Salle</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </>
    );
  }
}

interface Props {
  data: UserListData | undefined;
}
