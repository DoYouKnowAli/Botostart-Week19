import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Button from "../components/Button";
import DeleteModal from "../components/DeleteModal";
import Header from "../components/Header";
import Pagination from "../components/Pagination";
import ProductFormModal from "../components/ProductFormModal";
import ProductTable from "../components/ProductTable";
import Toast from "../components/Toast";
import { downloadCsv } from "../utils/csv";
import { getProducts } from "../services/api";
import manageIcon from "../assets/manage-products.svg";
import styles from "./Products.module.css";

const LIMIT = 10;

function Products() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const page = Math.max(1, parseInt(params.get("page"), 10) || 1);
  const [search, setSearch] = useState(query);
  const [prevQuery, setPrevQuery] = useState(query);
  const [selected, setSelected] = useState([]);
  const [toast, setToast] = useState("");

  if (query !== prevQuery) {
    setPrevQuery(query);
    if (search.trim() !== query) setSearch(query);
  }

  const goTo = useCallback(
    (q, p, options) => {
      const next = {};
      if (q) next.q = q;
      if (p > 1) next.page = p;
      setParams(next, options);
    },
    [setParams],
  );
  const clearToast = useCallback(() => setToast(""), []);
  const [products, setProducts] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modal, setModal] = useState(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (search.trim() === query) return;
      goTo(search.trim(), 1, { replace: true });
    }, 400);
    return () => clearTimeout(timer);
  }, [search, query, goTo]);

  useEffect(() => {
    let ignore = false;

    const load = async () => {
      setLoading(true);
      setError("");
      setSelected([]);
      try {
        const res = await getProducts({ page, limit: LIMIT, name: query });
        if (ignore) return;
        if (res.data.length === 0 && page > 1) {
          goTo(query, page > 100 ? 1 : page - 1, { replace: true });
          return;
        }
        setProducts(res.data);
        setTotalPages(res.totalPages);
      } catch {
        if (!ignore) setError("دریافت محصولات ناموفق بود.");
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    load();
    return () => {
      ignore = true;
    };
  }, [page, query, version, goTo]);

  let message = "";
  if (loading) message = "در حال دریافت...";
  else if (error) message = error;
  else if (products.length === 0) message = "محصولی پیدا نشد.";

  const closeModal = () => setModal(null);

  const handleSuccess = (text) => {
    setToast(text);
    closeModal();
    setVersion((v) => v + 1);
  };

  const handleExport = async () => {
    try {
      const res = await getProducts({ page: 1, limit: 100000, name: query });
      if (!res.data.length) return;
      downloadCsv(res.data);
      setToast("فایل CSV دانلود شد.");
    } catch {
      setError("خروجی گرفتن ناموفق بود.");
    }
  };

  return (
    <main className={styles.page}>
      <Header search={search} onSearch={setSearch} />

      <div className={styles.toolbar}>
        <h1 className={styles.title}>
          <img className="theme-icon" src={manageIcon} alt="" />
          مدیریت کالا
        </h1>
        <div className={styles.tools}>
          {selected.length > 0 && (
            <Button
              variant="danger"
              onClick={() => setModal({ type: "delete", ids: selected })}
            >
              حذف انتخاب‌شده‌ها ({selected.length.toLocaleString("fa-IR")})
            </Button>
          )}
          <Button variant="secondary" onClick={handleExport}>
            خروجی CSV
          </Button>
          <Button onClick={() => setModal({ type: "form" })}>
            افزودن محصول
          </Button>
        </div>
      </div>

      <ProductTable
        products={products}
        message={message}
        onEdit={(product) => setModal({ type: "form", product })}
        onDelete={(product) => setModal({ type: "delete", ids: [product.id] })}
        selected={selected}
        onSelect={setSelected}
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        onChange={(n) => goTo(query, n)}
      />

      <Toast text={toast} onDone={clearToast} />

      {modal?.type === "form" && (
        <ProductFormModal
          product={modal.product}
          onClose={closeModal}
          onSaved={() =>
            handleSuccess(
              modal.product ? "تغییرات ذخیره شد." : "محصول اضافه شد.",
            )
          }
        />
      )}
      {modal?.type === "delete" && (
        <DeleteModal
          ids={modal.ids}
          onClose={closeModal}
          onDeleted={() => handleSuccess("حذف انجام شد.")}
        />
      )}
    </main>
  );
}

export default Products;
