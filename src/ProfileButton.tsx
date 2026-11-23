import "./ProfileButton.css";

/**
 * A profil menü kerek gombja ezzel lehet átmenni a profil menüre
 */
export function ProfileButton({ onClick }: { onClick: () => void }) {
  return (
    <button aria-label="Profile" className="profile-button" onClick={onClick}>
      <span className="icon" aria-hidden="true">
        person
      </span>
    </button>
  );
}
