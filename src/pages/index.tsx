import axios from "axios";
import { GetStaticProps } from "next";
import Link from "next/link";
export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

interface UserProps {
  users: User[];
}

export default function home({ users }: UserProps) {
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Daftar Pengguna</h1>
      <div className="grid gap-4">
        {users.map((user) => (
          <Link
            key={user.id}
            href={`/users/${user.id}`}
            className="border p-4 rounded hover:bg-gray-50"
          >
            <h2 className="text-xl text-blue-600">{user.name}</h2>
            <p className="text-gray-600">{user.email}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  try {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/users"
    );

    return {
      props: {
        users: response.data.slice(0, 11),
      },
    };
  } catch (err) {
    console.error("Error fetching users: ", err);
    return {
      props: {
        users: [],
      },
    };
  }
};
