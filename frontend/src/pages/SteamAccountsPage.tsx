import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Alert, Button, Card, Container, Form, Navbar, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { AxiosError } from 'axios';
import { steamAccountsApi } from '../api/steamAccounts.api';
import { useAuth } from '../context/AuthContext';

const steamIdSchema = z.object({
    steamId: z
      .string()
      .trim()
      .regex(/^\d{17}$/, 'SteamID64 musi składać się z dokładnie 17 cyfr'),
});

type SteamIdFormValues = z.infer<typeof steamIdSchema>;

export function SteamAccountsPage() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [serverError, setServerError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [isUnlinking, setIsUnlinking] = useState(false);

    const {
        register,
        handleSubmit,
        getValues,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<SteamIdFormValues>({
        resolver: zodResolver(steamIdSchema),
    });

    const handleApiError = (error: unknown, fallback: string) => {
        if (error instanceof AxiosError) {
            const message = (
        error.response?.data as { message?: string | string[] } | undefined)?.message;
      if (Array.isArray(message)) {
        setServerError(message.join(', '));
      } else {
        setServerError(message || fallback);
      }
    } else {
      setServerError('Wystąpił nieoczekiwany błąd.');
    }
  };

  const onLink = async (values: SteamIdFormValues) => {
    setServerError(null);
    setSuccessMessage(null);
    try {
      await steamAccountsApi.link(values.steamId);
      setSuccessMessage(`Pomyślnie podłączono konto Steam: ${values.steamId}`);
      reset();
    } catch (error) {
      handleApiError(error, 'Nie udało się podłączyć konta Steam.');
    }
};

const onUnlink = async () => {
    const steamId = getValues('steamId').trim();
    if (!/^\d{17}$/.test(steamId)) {
      setServerError('Aby odłączyć konto, wpisz poprawny 17-cyfrowy SteamID64.');
      setSuccessMessage(null);
      return;
    }

    setServerError(null);
    setSuccessMessage(null);
    setIsUnlinking(true);
    try {
      await steamAccountsApi.unlink(steamId);
      setSuccessMessage(`Pomyślnie odłączono konto Steam: ${steamId}`);
      reset();
    } catch (error) {
      handleApiError(error, 'Nie udało się odłączyć konta Steam.');
    } finally {
      setIsUnlinking(false);
    }
};

const handleLogout = async () => {
    await logout();
    navigate('/login');
};

return (
    <>
      <Navbar className="border-bottom mb-4">
        <Container>
          <Navbar.Brand>Steam-Hub</Navbar.Brand>
          <div className="d-flex align-items-center gap-3">
            {user?.email && (
              <span className="text-body-secondary small">{user.email}</span>
            )}
            <Button variant="outline-secondary" size="sm" onClick={handleLogout}>
              Wyloguj
            </Button>
          </div>
        </Container>
      </Navbar>

      <Container style={{ maxWidth: '540px' }}>
        <Card className="shadow-sm">
          <Card.Body className="p-4">
            <h2 className="mb-3">Konta Steam</h2>
            <p className="text-body-secondary small mb-4">
              Podaj swój 17-cyfrowy identyfikator SteamID64, aby podłączyć lub
              odłączyć konto Steam.
            </p>

            {serverError && <Alert variant="danger">{serverError}</Alert>}
            {successMessage && <Alert variant="success">{successMessage}</Alert>}

            <Form onSubmit={handleSubmit(onLink)} noValidate>
              <Form.Group className="mb-4" controlId="steamIdInput">
                <Form.Label>SteamID64</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="np. 76561198000000000"
                  isInvalid={Boolean(errors.steamId)}
                  {...register('steamId')}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.steamId?.message}
                </Form.Control.Feedback>
              </Form.Group>

              <div className="d-flex gap-2">
                <Button
                  type="submit"
                  variant="primary"
                  disabled={isSubmitting || isUnlinking}
                >
                  {isSubmitting ? (
                    <>
                      <Spinner
                        as="span"
                        animation="border"
                        size="sm"
                        className="me-2"
                      />
                      Podłączanie...
                    </>
                  ) : (
                    'Podłącz konto'
                  )}
                </Button>

                <Button
                  type="button"
                  variant="outline-danger"
                  disabled={isSubmitting || isUnlinking}
                  onClick={onUnlink}
                >
                  {isUnlinking ? (
                    <>
                      <Spinner
                        as="span"
                        animation="border"
                        size="sm"
                        className="me-2"
                      />
                      Odłączanie...
                    </>
                  ) : (
                    'Odłącz konto'
                  )}
                </Button>
              </div>
            </Form>
          </Card.Body>
        </Card>
      </Container>
    </>
  );
}