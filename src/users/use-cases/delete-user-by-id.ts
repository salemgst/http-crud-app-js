export const deleteUserById = async (
  id: string,
) => {
  const url = new URL(`/users/${id}`, import.meta.env.PUBLIC_BASE_URL);

  const resp = await fetch(url.href, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });
  const deletedUser = await resp.json();
  console.log({ deletedUser });

  return deletedUser;
};
