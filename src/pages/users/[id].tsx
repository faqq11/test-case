import axios from "axios";
import { GetServerSideProps } from "next";
import { User } from "..";
import Link from "next/link";

interface UserByIdProps {
  user: User;
}

export default function UserByIdPage({ user }: UserByIdProps) {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium mb-6"
        >
          Back
        </Link>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{user.name}</h1>
          <p className="text-xl text-gray-600 mb-8">@{user.username}</p>

          <div className="space-y-6">
            <Section title="Informasi Kontak">
              <InfoItem label="Email" value={user.email} />
              <InfoItem label="Phone" value={user.phone} />
              <InfoItem label="Website" value={user.website} />
            </Section>

            <Section title="Alamat">
              <InfoItem
                label="Street"
                value={`${user.address.street}, ${user.address.suite}`}
              />
              <InfoItem label="City" value={user.address.city} />
              <InfoItem label="Zipcode" value={user.address.zipcode} />
            </Section>

            <Section title="Perusahaan">
              <InfoItem label="Name" value={user.company.name} />
              <InfoItem label="Catch Phrase" value={user.company.catchPhrase} />
              <InfoItem label="BS" value={user.company.bs} />
            </Section>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-gray-200 rounded-lg p-6">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">{title}</h2>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <p className="flex items-start text-gray-700">
      <span>
        <strong className="font-medium text-gray-900">{label}:</strong> {value}
      </span>
    </p>
  );
}

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
  try {
    if (!params?.id) {
      return { notFound: true };
    }

    const response = await axios.get(
      `https://jsonplaceholder.typicode.com/users/${params.id}`
    );

    return {
      props: {
        user: response.data,
      },
    };
  } catch (err) {
    if (axios.isAxiosError(err) && err.response?.status === 404) {
      return { notFound: true };
    }

    console.error("Error fetching user by id:", err);
    throw err;
  }
};
