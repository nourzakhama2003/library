package com.nourproject.library.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Builder
@NoArgsConstructor
@AllArgsConstructor
@Data
@Entity
public class Livre {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;
    String titre;
    @ManyToOne()
    @JoinColumn(name = "auteur_id")
    Auteur auteur;

    @Column(name = "livreImage",columnDefinition = "LONGTEXT")
    String livreImage;
}
