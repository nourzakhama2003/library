package com.nourproject.library.ErrorHandler;

import com.fasterxml.jackson.databind.exc.UnrecognizedPropertyException;
import com.nourproject.library.dtos.Response;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.http.HttpStatus;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.http.converter.HttpMessageNotReadableException;
import java.util.HashMap;


@ControllerAdvice
public class GlobalErrorHandler {

    @ExceptionHandler(HttpRequestMethodNotSupportedException.class)
    public ResponseEntity<Response> handleMethodNotAllowed(
            HttpRequestMethodNotSupportedException ex,
            HttpServletRequest request) {

        Response response = Response.builder()
                .status(HttpStatus.METHOD_NOT_ALLOWED.value())
                .message("Method '" + ex.getMethod() + "' is not supported for path '"
                        + request.getRequestURI()
                        + "'. Supported methods: " + ex.getSupportedHttpMethods())
                .build();

        return ResponseEntity.status(HttpStatus.METHOD_NOT_ALLOWED).body(response);
    }
    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    public ResponseEntity<Response> handleTypeMismatch(MethodArgumentTypeMismatchException ex, HttpServletRequest request) {
        String paramName = ex.getName();
        String requiredType = ex.getRequiredType() != null ? ex.getRequiredType().getSimpleName() : "unknown";

        Response response = Response.builder()
                .status(HttpStatus.BAD_REQUEST.value())
                .message("Invalid value for path variable '" + paramName +
                        "': expected type " + requiredType +
                        " but received '" + ex.getValue() + "'.")
                .build();

        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Response> handleMethodArgumentNotValidException(MethodArgumentNotValidException ex){
        HttpStatus status=HttpStatus.BAD_REQUEST;
        HashMap<String,String> arguments=new HashMap<>();
        ex.getBindingResult().getAllErrors().forEach(error->{
            String fieldName=((org.springframework.validation.FieldError)error).getField();
            String errorMessage=error.getDefaultMessage();
            arguments.put(fieldName,errorMessage);
        });

        return ResponseEntity.status(status).body(Response.builder().status(status.value()).message("invalid arguments").arguments(arguments).build());

    }
    // unknoun proprieties in json to dto
    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<Response> handleJsonErrors(HttpMessageNotReadableException ex) {
        Throwable cause = ex.getCause();

        String message;
        if (cause instanceof UnrecognizedPropertyException e) {
            message = "Unknown field '" + e.getPropertyName() +
                    "' in " + e.getReferringClass().getSimpleName();
        } else {
            message = "Invalid JSON: " + ex.getMostSpecificCause().getMessage();
        }

        Response response = Response.builder()
                .status(400)
                .message(message)

                .build();

        return ResponseEntity.badRequest().body(response);
    }


    @ExceptionHandler(NotFoundException.class)
    public ResponseEntity<Response> handleNotFoundException(Exception ex) {
        Response response=Response.builder()
                .status(HttpStatus.NOT_FOUND.value())
                .message(ex.getMessage())
                .build();
        return ResponseEntity.status(HttpStatus.NOT_FOUND.value()).body(response);
    }





    @ExceptionHandler(Exception.class)
    public ResponseEntity<Response> handleGenericException(Exception ex) {
        Response response = Response.builder()
                .status(500)
                .message("An unexpected error occurred: " + ex.getMessage())  // No full trace in prod
                .build();
        return ResponseEntity.status(500).body(response);
    }
}
