<?php
namespace App\Exceptions;

use Illuminate\Auth\AuthenticationException;
use Illuminate\Contracts\Support\Responsable;
use Illuminate\Foundation\Exceptions\Handler as ExceptionHandler;
use Illuminate\Http\Exceptions\HttpResponseException;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Throwable;

class Handler extends ExceptionHandler
{
    /**
     * A list of exception types with their corresponding custom log levels.
     *
     * @var array<class-string<\Throwable>, \Psr\Log\LogLevel::*>
     */
    protected $levels = [
        //
    ];

    /**
     * A list of the exception types that are not reported.
     *
     * @var array<int, class-string<\Throwable>>
     */
    protected $dontReport = [
        //
    ];

    /**
     * A list of the inputs that are never flashed to the session on validation exceptions.
     *
     * @var array<int, string>
     */
    protected $dontFlash = [
        'current_password',
        'password',
        'password_confirmation',
    ];

    /**
     * Register the exception handling callbacks for the application.
     */
    public function register(): void
    {
        //
    }

    public function render($request, Throwable $e)
    {
        // Let Laravel convert framework exceptions to their HTTP equivalents first:
        // ModelNotFoundException -> 404, AuthorizationException -> 403,
        // TokenMismatchException -> 419, etc. Without this they all became 500s.
        $e = $this->prepareException($this->mapException($e));

        // API / AJAX clients expect JSON, not HTML error pages. Local keeps the
        // debug page. Validation, auth redirects and exceptions that carry their
        // own response keep Laravel's default handling.
        if ($request->expectsJson()
            || app()->environment('local')
            || $e instanceof ValidationException
            || $e instanceof AuthenticationException
            || $e instanceof HttpResponseException
            || $e instanceof Responsable) {
            return parent::render($request, $e);
        }

        if ($e instanceof HttpExceptionInterface) {
            $statusCode = $e->getStatusCode();

            if (view()->exists("errors.$statusCode")) {
                return response()->view("errors.$statusCode", [
                    'exception' => $e,
                ], $statusCode, $e->getHeaders());
            }

            // No custom view (e.g. 405, 419, 429): keep the real status code
            // instead of turning it into a 500.
            return parent::render($request, $e);
        }

        // Real server errors.
        return response()->view('errors.500', [], 500);
    }
}
