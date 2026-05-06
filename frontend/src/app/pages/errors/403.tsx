// Import Dependencies
import { Link } from "react-router";

// Local Imports
import Error403Illustration from "@/assets/illustrations/error-403.svg";
import { Page } from "@/components/shared/Page";
import { Button } from "@/components/ui";
import { useHover } from "@/hooks";

// ----------------------------------------------------------------------

export default function Error403() {
  //const { primaryColorScheme: primary, isDark } = useThemeContext();
  const [btnRef, btnHovered] = useHover();

  return (
    <Page title="Error 403">
      <main className="min-h-100vh grid w-full grow grid-cols-1 place-items-center">
        <div className="w-full max-w-2xl p-6 text-center">
          <Error403Illustration
          />
          <p className="pt-4 text-xl font-semibold text-gray-800 dark:text-dark-50">
            Access Forbidden
          </p>
          <p className="pt-2 text-gray-500 dark:text-dark-200">
            You don’t have permission to view this page. <br />
            Please contact your administrator or return home.
          </p>
          <div className="mt-8">
            <Button
              component={Link}
              to="/"
              ref={btnRef}
              isGlow={btnHovered}
              color="primary"
              className="h-11 text-base"
            >
              Back To Home
            </Button>
          </div>
        </div>
      </main>
    </Page>
  );
}
