import "../App.css";

const Card = ({ user }) => {
  const { avatar_url, name, followers, public_repos, login, created_at } = user;

  const createdDate = new Date(created_at);

  return (
    <div className="user">
      <div>
        <img src="avatar_url" className="avatar" alt="User" />
      </div>
      <div>
        <a href={`https://github.com/${login}`}>{name || login}</a>
        <p>
          {" "}
          User joined on{" "}
          {`${createdDate.getDate()}
        ${createdDate.toLocalString("en-us", {
          month: "short",
        })}${createdDate.getFullYear()}
        `}
        </p>
      </div>
      <div>
        <div>
          <p>Public Repos</p>
          <p>{public_repos}</p>
        </div>
        <div>
          <p>Followers</p>
          <p>{followers}</p>
        </div>
        <div></div>
      </div>
    </div>
  );
};
export default Card;
