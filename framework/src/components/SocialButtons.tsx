export function SocialButtons() {
  return (
    <div className="form__social">
      <button
        type="button"
        className="form__social-btn"
        aria-label="Continue with Google"
      >
        <span className="form__social-icon" aria-hidden="true">
          G
        </span>
        Continue with Google
      </button>
      <button
        type="button"
        className="form__social-btn"
        aria-label="Sign in with Apple"
      >
        <span className="form__social-icon" aria-hidden="true">
          
        </span>
        Sign in with Apple
      </button>
    </div>
  );
}