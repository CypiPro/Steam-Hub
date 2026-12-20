import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Alert, Button, Card, Container, Form, Spinner } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { AxiosError } from 'axios';
import { useAuth } from '../context/AuthContext';

const loginSchema = z.object({
    email: z.string().email('Podaj poprawny adres e-mail'),
    password: z.string().min(1, 'Podaj hasło'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginPage() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [serverError, setServerError] = useState<string | null>(null);
    
    const {
        register, 
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (values: LoginFormValues) => {
        setServerError(null);
        try {
            await login({ 
                email: values.email, 
                password: values.password 
            });
            navigate('/steam-accounts');
        } catch (error) {
            if (error instanceof AxiosError) {
                const message = (
                    error.response?.data as { message?: string | string[] } | undefined)?.message;
                if (Array.isArray(message)) {
                    setServerError(message.join(', '));
                } else {
                    setServerError(message || 'Nieprawidłowy e-mail lub hasło.');
                }
            } else {
                setServerError('Wystąpił nieoczekiwany błąd.');
            }
        }
    };

    return (
    <Container className="py-5" style={{ maxWidth: '460px' }}>
      <Card>
        <Card.Body className="p-4">
          <h2 className="mb-4 text-center">Logowanie</h2>

          {serverError && <Alert variant="danger">{serverError}</Alert>}

          <Form onSubmit={handleSubmit(onSubmit)} noValidate>
            <Form.Group className="mb-3" controlId="loginEmail">
              <Form.Label>Adres e-mail</Form.Label>
              <Form.Control
                type="email"
                placeholder="jan@example.com"
                isInvalid={Boolean(errors.email)}
                {...register('email')}
              />
              <Form.Control.Feedback type="invalid">
                {errors.email?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-4" controlId="loginPassword">
              <Form.Label>Hasło</Form.Label>
              <Form.Control
                type="password"
                placeholder="Wpisz hasło"
                isInvalid={Boolean(errors.password)}
                {...register('password')}
              />
              <Form.Control.Feedback type="invalid">
                {errors.password?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Button
              type="submit"
              variant="primary"
              className="w-100"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Spinner
                    as="span"
                    animation="border"
                    size="sm"
                    className="me-2"
                  />
                  Logowanie...
                </>
              ) : (
                'Zaloguj się'
              )}
            </Button>
          </Form>

          <div className="text-center mt-3">
            Nie masz jeszcze konta? <Link to="/register">Zarejestruj się</Link>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}