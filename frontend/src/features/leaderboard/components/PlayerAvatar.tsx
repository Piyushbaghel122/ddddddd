interface PlayerAvatarProps {
  avatar?: string;
  name: string;
}

export function PlayerAvatar({ avatar, name }: PlayerAvatarProps) {
  if (avatar) {
    return <img alt={`${name}'s avatar`} src={avatar} />;
  }

  return (
    <span aria-hidden="true">
      {name
        .split(" ")
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase()}
    </span>
  );
}
