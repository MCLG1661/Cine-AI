/* ======================================================
   CineAI — Detalhes Avançados
   Fase 8.12
====================================================== */

(function () {
  "use strict";

  function formatNumber(value) {
    const number = Number(value);

    if (!Number.isFinite(number)) {
      return "—";
    }

    return new Intl.NumberFormat(
      "pt-BR"
    ).format(number);
  }

  function formatRating(value) {
    const number = Number(value);

    if (!Number.isFinite(number)) {
      return "—";
    }

    return number.toFixed(1);
  }

  function formatDate(value) {
    if (!value) {
      return "—";
    }

    const parts =
      String(value).split("-");

    if (parts.length !== 3) {
      return value;
    }

    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  function getMediaLabel(item) {
    return item?.mediaType === "tv"
      ? "Série"
      : "Filme";
  }

  function getGenres(item) {
    if (
      !Array.isArray(item?.genres) ||
      item.genres.length === 0
    ) {
      return "Não informado";
    }

    return item.genres.join(" • ");
  }

  function createExtraDetails() {
    const modal =
      document.getElementById(
        "detailsModal"
      );

    if (!modal) {
      return null;
    }

    let container =
      modal.querySelector(
        "#modalExtraDetails"
      );

    if (container) {
      return container;
    }

    const description =
      modal.querySelector(
        "#modalDescription"
      );

    if (!description) {
      return null;
    }

    container =
      document.createElement(
        "div"
      );

    container.id =
      "modalExtraDetails";

    container.className =
      "details-modal__extra";

    description.insertAdjacentElement(
      "afterend",
      container
    );

    return container;
  }

  function appendDetail(container, className, label, value) {
    const detail = document.createElement("div");
    detail.className = className;
    const heading = document.createElement("span");
    heading.textContent = label;
    const text = document.createElement("strong");
    text.textContent = value;
    detail.append(heading, text);
    container.append(detail);
    return detail;
  }

  function renderTmdbExtraDetails(item) {
    const container =
      createExtraDetails();

    if (!container) {
      return;
    }

    const originalTitle =
      item.originalTitle &&
      item.originalTitle !== item.title
        ? item.originalTitle
        : null;

    const grid = document.createElement("div");
    grid.className = "details-extra__grid";
    const fields = [
      ["Tipo", getMediaLabel(item)],
      ["Lançamento", formatDate(item.releaseDate)],
      ["Nota TMDB", `⭐ ${formatRating(item.rating)}`],
      ["Avaliações", formatNumber(item.voteCount)],
      ["Popularidade", formatNumber(item.popularity)],
      ["Gêneros", getGenres(item)]
    ];
    for (const [label, value] of fields) {
      appendDetail(grid, "details-extra__item", label, value);
    }
    container.append(grid);

    if (originalTitle) {
      appendDetail(container, "details-extra__original", "Título original", originalTitle);
    }

    if (item.trailerName) {
      const trailer = appendDetail(container, "details-extra__trailer", "Trailer disponível", item.trailerName);
      if (item.trailerOfficial) {
        const badge = document.createElement("small");
        badge.textContent = "✓ Trailer oficial";
        trailer.append(badge);
      }
    }
  }

  function renderLocalExtraDetails(item) {
    const container =
      createExtraDetails();

    if (!container) {
      return;
    }

    container.innerHTML = `
      <div class="details-extra__grid">

        <div class="details-extra__item">
          <span>Tipo</span>
          <strong>
            ${
              item.type === "series"
                ? "Série"
                : "Filme"
            }
          </strong>
        </div>

        <div class="details-extra__item">
          <span>Ano</span>
          <strong>
            ${item.year || "—"}
          </strong>
        </div>

        <div class="details-extra__item">
          <span>Avaliação</span>
          <strong>
            ⭐ ${item.rating || "—"}
          </strong>
        </div>

        <div class="details-extra__item">
          <span>Duração</span>
          <strong>
            ${item.duration || "—"}
          </strong>
        </div>

        <div class="details-extra__item">
          <span>Gênero</span>
          <strong>
            ${item.genre || "—"}
          </strong>
        </div>

      </div>
    `;
  }

  const originalOpenTmdbDetails =
    openTmdbDetails;

  openTmdbDetails =
    function (item) {
      originalOpenTmdbDetails(item);

      renderTmdbExtraDetails(item);
    };

  const originalOpenLocalDetails =
    openLocalDetails;

  openLocalDetails =
    function (item) {
      originalOpenLocalDetails(item);

      renderLocalExtraDetails(item);
    };

})();
