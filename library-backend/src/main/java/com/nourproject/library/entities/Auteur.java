package com.nourproject.library.entities;


import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;



@Builder
@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity(name = "auteur")
@Table(name = "auteur")
public class Auteur {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;
    @Column(name = "nom")
    String nom;
    @Column(name = "prenom")
    String prenom;
    @OneToMany(mappedBy = "auteur")
    List<Livre> livres=new ArrayList<Livre>();
@Column(name = "auteurImage",columnDefinition = "LONGTEXT")
    String auteurImage;
}
