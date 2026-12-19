package com.prepai.platform.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Entity
@Table(name = "sources")
public class Source {

    @Id
    @Column(length = 64)
    private String id;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(length = 200)
    private String authors;

    @Column(length = 80)
    private String editionOrVersion;

    @Column(nullable = false, length = 40)
    private String type; // 'textbook', 'official_docs', 'standard', 'curated_bank'

    @Column(length = 500)
    private String url;

    @Column(length = 200)
    private String subjectTags; // comma-separated subject IDs, e.g. 'os,dbms,cn,oops'

    @Column(columnDefinition = "TEXT")
    private String notes;

    public Source() {}

    public Source(String id, String title, String authors, String editionOrVersion,
                  String type, String url, String subjectTags, String notes) {
        this.id = id;
        this.title = title;
        this.authors = authors;
        this.editionOrVersion = editionOrVersion;
        this.type = type;
        this.url = url;
        this.subjectTags = subjectTags;
        this.notes = notes;
    }

    @Transient
    @JsonProperty("subjects")
    public List<String> getSubjectTagList() {
        if (subjectTags == null || subjectTags.isBlank()) {
            return Collections.emptyList();
        }
        return Arrays.stream(subjectTags.split(","))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .collect(Collectors.toList());
    }

    public boolean matchesSubject(String subjectId) {
        if (subjectId == null || subjectId.isBlank()) {
            return true;
        }
        String target = subjectId.trim().toLowerCase();
        return getSubjectTagList().stream().anyMatch(tag -> tag.equalsIgnoreCase(target));
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getAuthors() {
        return authors;
    }

    public void setAuthors(String authors) {
        this.authors = authors;
    }

    public String getEditionOrVersion() {
        return editionOrVersion;
    }

    public void setEditionOrVersion(String editionOrVersion) {
        this.editionOrVersion = editionOrVersion;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getUrl() {
        return url;
    }

    public void setUrl(String url) {
        this.url = url;
    }

    public String getSubjectTags() {
        return subjectTags;
    }

    public void setSubjectTags(String subjectTags) {
        this.subjectTags = subjectTags;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }
}
