import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Alert, Button, Card, Container, Form, Spinner } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { AxiosError } from 'axios';
import { authApi } from '../api/auth.api';

const registerSchema = z.object({
    email: z.string().email({ message: 'Podaj poprawny adres e-mail' }),
    password: z.string().min(6, { message: 'Hasło musi mieć co najmniej 6 znaków' }),
    confirmPassword: z.string().min(6, { message: 'Hasło musi mieć co najmniej 6 znaków' }),
}).refine((data) => data.password === data.confirmPassword, {
    message: 'Hasła muszą być takie same',
    path: ['confirmPassword'],
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export function RegisterPage() {
    const navigate = useNavigate();
    const [serverError, setServerError] = useState<string | null>(null);

    const{
        register, 
        handleSubmit, 
        formState: { errors, isSubmitting }, 
    } = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (values: RegisterFormValues) => {
        setServerError(null);
        try {
            await authApi.register({ 
                email: values.email, password: values.password });
            navigate('/login');
        } catch (error) {
            if (error instanceof AxiosError) {
                const message = 
                (error.response?.data as { message?: string | string[] } | undefined)?.message;
                if (Array.isArray(message)) {
                    setServerError(message.join(', '));
                } else {
                    setServerError(message || 'Nie udało się utworzyć konta.');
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
          <h2 className="mb-4 text-center">Rejestracja</h2>

          {serverError && <Alert variant="danger">{serverError}</Alert>}

          <Form onSubmit={handleSubmit(onSubmit)} noValidate>
            <Form.Group className="mb-3" controlId="registerEmail">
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

            <Form.Group className="mb-3" controlId="registerPassword">
              <Form.Label>Hasło</Form.Label>
              <Form.Control
                type="password"
                placeholder="Minimum 6 znaków"
                isInvalid={Boolean(errors.password)}
                {...register('password')}
              />
              <Form.Control.Feedback type="invalid">
                {errors.password?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-4" controlId="registerConfirmPassword">
              <Form.Label>Powtórz hasło</Form.Label>
              <Form.Control
                type="password"
                placeholder="Powtórz hasło"
                isInvalid={Boolean(errors.confirmPassword)}
                {...register('confirmPassword')}
              />
              <Form.Control.Feedback type="invalid">
                {errors.confirmPassword?.message}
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
                  Rejestrowanie...
                </>
              ) : (
                'Zarejestruj się'
              )}
            </Button>
          </Form>

          <div className="text-center mt-3">
            Masz już konto? <Link to="/login">Zaloguj się</Link>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}