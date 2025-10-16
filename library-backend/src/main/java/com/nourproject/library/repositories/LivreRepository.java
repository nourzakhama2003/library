package com.nourproject.library.repositories;

import com.nourproject.library.entities.Livre;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LivreRepository  extends JpaRepository<Livre,Long> {
}
