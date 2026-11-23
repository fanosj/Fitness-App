import "./MenuButton.css";

/**A menük gombjáért felelős komponens*/
export function MenuButton({
  name,
  onClick,
  icon,
  variant = "secondary",
}: {
  /**A button tartalma */
  name: string;
  /**A kattintáskor lefutó függvény */
  onClick: () => void;
  /**A megjelenítendő icon, opcionális ez is */
  icon?: string;
  /**csak css-hez szükséges prop primary a fő menükhöz pl: workout *, secondary a másodlagosokhoz: statistics,
   * back : visszanyíl ami elég sok helyen szerepel, alapból opcionális
   */
  variant?: "primary" | "secondary" | "back";
}) {
  return (
    <button
      className={`menu-button menu-button--${variant}`}
      onClick={onClick}
      aria-label={name}
    >
      {icon && (
        <span className="icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="menu-button__label">{name}</span>
    </button>
  );
}
