import type { GitHubUser } from '../types';

type SuggestionDropdownProps = {
  suggestions: GitHubUser[];
  onSelect: (username: string) => void;
};

const SuggestionDropdown = ({
  suggestions,
  onSelect,
}: SuggestionDropdownProps) => {
  if (!suggestions?.length) return null;
 // if (!show || suggestions.length === 0) return null;

  return (
    <ul className='suggestions'>
      {suggestions.slice(0, 5).map((user: GitHubUser) => (
        <li key={user.login} onClick={() => onSelect(user.login)}>
          <img src={user.avatar_url} alt={user.login} className='avatar-xs' />
          {user.login}
        </li>
      ))}
    </ul>
  );
};

export default SuggestionDropdown;